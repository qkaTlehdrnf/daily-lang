package io.github.qkatlehdrnf.dailylang;

import android.app.Activity;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.IntentSenderRequest;
import androidx.activity.result.contract.ActivityResultContracts;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.auth.api.identity.AuthorizationRequest;
import com.google.android.gms.auth.api.identity.AuthorizationResult;
import com.google.android.gms.auth.api.identity.Identity;
import com.google.android.gms.common.api.ApiException;
import com.google.android.gms.common.api.Scope;
import java.util.Collections;

/**
 * 구글 드라이브 동기화용 로그인(권한 받기).
 * 폰에 로그인된 구글 계정으로 "드라이브의 이 앱 전용 숨은 폴더(appDataFolder)"만 쓸 수 있는 권한을 받고,
 * 짧게 쓰는 접근 토큰을 돌려줍니다. 실제 파일 읽고 쓰기는 app.js 가 Drive REST API로 합니다.
 * 토큰은 저장하지 않습니다. 동기화할 때마다 다시 부르면 구글 서비스가 캐시된 토큰을 주거나 새로 받아 줍니다.
 *
 * 구글 클라우드 콘솔에 이 앱의 패키지 이름과 서명 키 SHA-1로 "Android" OAuth 클라이언트가 등록돼 있어야 합니다(README 참고).
 */
@CapacitorPlugin(name = "DriveAuth")
public class DriveAuthPlugin extends Plugin {
    private static final String SCOPE = "https://www.googleapis.com/auth/drive.appdata";
    private ActivityResultLauncher<IntentSenderRequest> consent;
    private PluginCall pending;

    @Override
    public void load() {
        // 처음 한 번은 계정 선택·동의 화면이 떠야 합니다. 그 결과를 받을 곳을 미리 등록해 둡니다.
        consent = getActivity().registerForActivityResult(new ActivityResultContracts.StartIntentSenderForResult(), result -> {
            PluginCall call = pending;
            pending = null;
            if (call == null) return;
            if (result.getResultCode() != Activity.RESULT_OK) {
                call.reject("동의 화면을 닫았어요", "CANCELED");
                return;
            }
            try {
                AuthorizationResult ar = Identity.getAuthorizationClient(getActivity()).getAuthorizationResultFromIntent(result.getData());
                finish(call, ar);
            } catch (ApiException e) {
                call.reject(e.getMessage(), "AUTH_" + e.getStatusCode());
            }
        });
    }

    @PluginMethod
    public void authorize(PluginCall call) {
        boolean interactive = Boolean.TRUE.equals(call.getBoolean("interactive", true));
        AuthorizationRequest req = AuthorizationRequest.builder()
            .setRequestedScopes(Collections.singletonList(new Scope(SCOPE)))
            .build();
        Identity.getAuthorizationClient(getActivity())
            .authorize(req)
            .addOnSuccessListener(res -> {
                if (!res.hasResolution()) {
                    finish(call, res);
                    return;
                }
                // 아직 권한을 준 적이 없거나 취소했어요: 사용자가 버튼을 눌렀을 때만 동의 화면을 띄웁니다
                if (!interactive || res.getPendingIntent() == null) {
                    call.reject("구글 드라이브 연결이 필요해요", "NEED_CONSENT");
                    return;
                }
                if (pending != null) pending.reject("다른 요청이 진행 중이에요", "BUSY");
                pending = call;
                consent.launch(new IntentSenderRequest.Builder(res.getPendingIntent().getIntentSender()).build());
            })
            .addOnFailureListener(e -> {
                String code = e instanceof ApiException ? "AUTH_" + ((ApiException) e).getStatusCode() : "AUTH_FAILED";
                call.reject(e.getMessage(), code);
            });
    }

    private void finish(PluginCall call, AuthorizationResult res) {
        if (res.getAccessToken() == null) {
            call.reject("토큰을 받지 못했어요", "NO_TOKEN");
            return;
        }
        JSObject out = new JSObject();
        out.put("accessToken", res.getAccessToken());
        call.resolve(out);
    }
}
