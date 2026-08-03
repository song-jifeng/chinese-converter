# 简繁转换 + 拼音标注

> 原创 Android 简繁转换工具 — 离线运行，内置 1800+ 简繁映射，支持拼音标注和多音字词组

## 功能特性

- 🔄 **简繁双向转换** — 自动识别方向，可手动指定简→繁 / 繁→简
- 📝 **拼音标注** — 转换结果自动标注拼音，支持多音字词组优先匹配
- 🌐 **离线运行** — 内置完整映射表，无需网络（无 INTERNET 权限）
- 📋 **一键复制** — 支持复制结果（含拼音）
- ⚡ **实时转换** — 输入即转换，带防抖优化
- ⌨️ **快捷键** — Ctrl+Enter 快捷转换
- 🌙 **暗色模式** — 跟随系统主题自动切换
- 🏷️ **版本号** — 内置版本号 v1.0，方便问题反馈

## 项目结构

```
简繁转换_源码/
├── build.gradle                      # 项目级构建配置
├── settings.gradle                   # 项目设置
├── gradle.properties                 # Gradle 属性
├── gradle/wrapper/
│   └── gradle-wrapper.properties     # Gradle Wrapper 配置
└── app/
    ├── build.gradle                  # 模块级构建配置
    ├── proguard-rules.pro            # 混淆规则
    └── src/
        ├── main/
        │   ├── AndroidManifest.xml   # 应用清单
        │   ├── assets/
        │   │   ├── converter.html    # 转换引擎 UI + 逻辑 (~350行)
        │   │   ├── data.js           # 映射数据（独立 JSON 格式, ~1800条）
        │   │   └── converter.test.js # JS 单元测试（32项）
        │   ├── java/com/chinesetool/converter/
        │   │   └── MainActivity.java # 主活动 (WebView 壳)
        │   └── res/
        │       ├── layout/
        │       │   └── activity_main.xml  # 布局文件
        │       └── values/
        │           └── strings.xml        # 字符串资源
        └── test/java/com/chinesetool/converter/
            └── MainActivityTest.java     # 单元测试
```

## 技术栈

- **Android 壳**：Java + AppCompatActivity + WebView
- **转换引擎**：纯 HTML5 + CSS3 + JavaScript（离线映射表）
- **最低 SDK**：21 (Android 5.0)
- **目标 SDK**：34 (Android 14)
- **构建工具**：Gradle 8.2 + Android Gradle Plugin 8.2
- **测试框架**：JUnit 4 + Robolectric + Node.js 单元测试

## 核心文件

| 文件 | 说明 | 行数 |
|------|------|-----:|
| `data.js` | 1800+ 简繁映射数据（独立 JSON 格式） | ~1800 |
| `converter.html` | 转换引擎 UI + 转换逻辑 + 多音字处理 | ~350 |
| `MainActivity.java` | Android WebView 壳 | 82 |
| `converter.test.js` | JS 核心逻辑测试（32 项，100% 通过） | ~150 |

## 使用方法

### 用 Android Studio 打开
直接打开 `简繁转换_源码/` 目录作为项目

### 命令行构建
```bash
cd 简繁转换_源码
./gradlew assembleDebug
```

### 运行 JS 单元测试
```bash
cd app/src/main/assets
node converter.test.js
```

### 运行 Android 单元测试
```bash
./gradlew test
```

## 数据规模

- 内置 **1800+** 简繁字符映射对
- 按部首分类（门、讠、钅、纟、车、衤、⺮ 等 60+ 部首）
- 覆盖常用汉字及 GB2312 字符集
- 每个字符均标注拼音
- 支持 **100+ 多音字词组** 优先匹配

## 修复清单

| # | 问题 | 修复 |
|---|------|------|
| 1 | 🔴 包名 `com.stocksimulator.thssim` | ✅ 改为 `com.chinesetool.converter` |
| 2 | 🟡 `game.html` 文件名误导 | ✅ 重命名为 `converter.html` |
| 3 | 🟡 ProGuard 规则引用了不存在的类 | ✅ 清理，只保留有效规则 |
| 4 | 🟡 映射数据大量重复（317条） | ✅ 去重，从 2062 → 1745 条 |
| 5 | 🟡 多音字逐字标注，无词组处理 | ✅ 添加 100+ 多音字词组优先匹配 |
| 6 | 🟡 声明 INTERNET 权限但无需联网 | ✅ 移除权限 + network_security_config |
| 7 | 🟡 核心转换逻辑零测试 | ✅ 添加 32 项 JS 单元测试，100% 通过 |
| 8 | 🟡 缺少暗色模式 | ✅ 添加 `prefers-color-scheme: dark` 支持 |
| 9 | 🟡 无版本号展示 | ✅ 添加版本号 v1.0 到 UI 和 footer |
| 10 | 🟡 数据内联在 HTML | ✅ 抽离为独立 `data.js` 文件 |

## 原创声明

本应用为原创开发，基于纯前端离线映射表实现简繁转换和拼音标注功能。