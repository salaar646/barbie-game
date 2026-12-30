package io.github.salaar646.peachyplace;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import java.io.IOException;
import java.io.OutputStream;

public final class MainActivity extends Activity {
    // Use a stable HTTPS origin for localStorage, even across app upgrades.
    private static final String ORIGIN = "https://appassets.androidplatform.net/";
    private WebView game;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                int types = WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout();
                android.graphics.Insets padding = insets.getInsets(types);
                view.setPadding(padding.left, padding.top, padding.right, padding.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        game = new WebView(this);
        root.addView(game);
        setContentView(root);
        WebSettings settings = game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setTextZoom(100);
        game.setWebViewClient(new GameAssets());
        game.addJavascriptInterface(new Photos(), "PeachyAndroid");
        game.loadUrl(ORIGIN + "index.html");
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::goBack);
        }
    }

    private final class GameAssets extends WebViewClient {
        @Override public void onPageFinished(WebView view, String url) {
            // Old versions can parse the HTML but cannot display the full-height game.
            view.evaluateJavascript(
                    "if (!CSS.supports('height','100dvh') || !window.HTMLDialogElement) {"
                    + "document.body.textContent = 'Please update Android System WebView and reopen Peachy Place.';"
                    + "document.body.style.padding = '24px'; }", null);
        }

        @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return true; // The game is one page. Do not navigate to other documents.
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            String url = request.getUrl().toString();
            if (url.startsWith("data:image/")) return null; // Local canvas photo export.
            if (url.startsWith(ORIGIN)) {
                String file = url.substring(ORIGIN.length());
                if (file.matches("index\\.html|[A-Za-z0-9_.-]+\\.(css|js)")) {
                    String type = file.endsWith(".css") ? "text/css"
                            : file.endsWith(".js") ? "text/javascript" : "text/html";
                    try {
                        return new WebResourceResponse(type, "UTF-8", getAssets().open(file));
                    } catch (IOException ignored) {
                        // Missing packaged asset. Never forward to the network.
                    }
                }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, null);
        }
    }

    // The WebView bridge runs on a worker thread. Only the bundled game can invoke it.
    public final class Photos {
        private static final String PREFIX = "data:image/png;base64,";

        @JavascriptInterface public void savePhoto(String data) {
            if (data == null || !data.startsWith(PREFIX) || data.length() > 16 * 1024 * 1024) {
                toast("Unable to save this photo.");
                return;
            }
            ContentResolver resolver = getContentResolver();
            Uri photo = null;
            try {
                byte[] png = Base64.decode(data.substring(PREFIX.length()), Base64.DEFAULT);
                ContentValues meta = new ContentValues();
                meta.put(MediaStore.Images.Media.DISPLAY_NAME, "Peachy-" + System.currentTimeMillis() + ".png");
                meta.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                meta.put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Peachy Place");
                meta.put(MediaStore.Images.Media.IS_PENDING, 1);
                photo = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, meta);
                if (photo == null) throw new IOException();
                try (OutputStream out = resolver.openOutputStream(photo)) {
                    if (out == null) throw new IOException();
                    out.write(png);
                }
                meta.clear();
                meta.put(MediaStore.Images.Media.IS_PENDING, 0);
                if (resolver.update(photo, meta, null, null) != 1) throw new IOException();
                toast("Photo saved to Pictures/Peachy Place");
            } catch (IOException | RuntimeException failure) {
                if (photo != null) {
                    try {
                        resolver.delete(photo, null, null);
                    } catch (RuntimeException ignored) {
                        // The system also expires interrupted pending writes.
                    }
                }
                toast("Could not save. Check your phone’s free space.");
            }
        }
    }

    private void toast(String message) {
        runOnUiThread(() -> Toast.makeText(this, message, Toast.LENGTH_SHORT).show());
    }

    private void goBack() {
        game.evaluateJavascript(
                "(()=>{const d=document.querySelector('dialog[open]');if(d){d.close();return true}const exit=document.querySelector('[data-act=\"safari:leave\"]');if(!exit)return false;exit.click();return true})()",
                handled -> { if (!"true".equals(handled)) moveTaskToBack(true); });
    }

    @Override public void onBackPressed() { goBack(); }
    @Override protected void onResume() { super.onResume(); game.onResume(); }
    @Override protected void onPause() { game.onPause(); super.onPause(); }
    @Override protected void onDestroy() {
        game.removeJavascriptInterface("PeachyAndroid");
        ((FrameLayout) game.getParent()).removeView(game);
        game.destroy();
        super.onDestroy();
    }
}
