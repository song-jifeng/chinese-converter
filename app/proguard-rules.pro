# 保留 R 类
-keep class com.chinesetool.converter.R$* { *; }

# 保留 Activity
-keep class com.chinesetool.converter.MainActivity { *; }

# 保留所有 native 方法
-keepclasseswithmembernames class * { native <methods>; }