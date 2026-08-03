package com.chinesetool.converter;

import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.annotation.Config;

import static org.junit.Assert.*;

/**
 * 简繁转换 - 主界面单元测试
 */
@RunWith(RobolectricTestRunner.class)
@Config(manifest = Config.NONE)
public class MainActivityTest {

    @Test
    public void testActivityCreated() {
        MainActivity activity = Robolectric.buildActivity(MainActivity.class)
                .create()
                .start()
                .resume()
                .get();
        assertNotNull(activity);
    }

    @Test
    public void testActivityHasWebView() {
        MainActivity activity = Robolectric.buildActivity(MainActivity.class)
                .create()
                .start()
                .resume()
                .get();
        assertNotNull(activity.findViewById(R.id.webView));
    }
}