# \#async 指令 (脚本指令)

指定宏是否应以异步方式（作为单独的线程）运行。该指令必须在主代码上方，脚本的第一行中指定。

```
#async = "off" (or "on")
```

## 参数

"off" (or "on")

如果指定 "off"，将不会以异步方式运行宏。否则将以异步方式运行该宏。默认值取决于宏的运行方式。如果宏在指定事件中运行，则默认为 "off"。如果宏是通过代码片段插件执行，则会始终同步运行该宏。除此之外，在 **自定义宏** 对话框中的 [**选项** 页面](../../dlg/macro_customize/options/index) 中指定默认值。

## 备注

在 V8 宏中、在由 [#include](include) 指令包括的文件中、在由 [`ExecuteMacro` 方法](../editor/editor_executemacro) 以 eeRunText 作为文本运行的宏中，以及以 eeMacroSyncOnly 运行宏时，将忽略此指令。

## 示例

不用异步方式运行宏。

```
#async = "off"
```

## 版本

支持 EmEditor Professional 20.8 或之后的版本。
