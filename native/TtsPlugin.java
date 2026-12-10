package com.dronarena.game;

import android.speech.tts.TextToSpeech;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;

@CapacitorPlugin(name = "DronTTS")
public class TtsPlugin extends Plugin {
    private TextToSpeech tts;
    private volatile boolean ready = false;

    @Override
    public void load() {
        tts = new TextToSpeech(getContext().getApplicationContext(), status -> {
            if (status == TextToSpeech.SUCCESS) {
                int r = tts.setLanguage(new Locale("ru", "RU"));
                ready = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            }
        });
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text");
        if (!ready || text == null || text.isEmpty()) { call.resolve(); return; }
        try {
            tts.setPitch(call.getFloat("pitch", 1f));
            tts.setSpeechRate(call.getFloat("rate", 1f));
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "cm");
        } catch (Exception e) { }
        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        try { if (tts != null) tts.stop(); } catch (Exception e) { }
        call.resolve();
    }

    @PluginMethod
    public void ok(PluginCall call) {
        JSObject o = new JSObject();
        o.put("ready", ready);
        call.resolve(o);
    }

    @Override
    protected void handleOnDestroy() {
        try { if (tts != null) { tts.stop(); tts.shutdown(); } } catch (Exception e) { }
    }
}
