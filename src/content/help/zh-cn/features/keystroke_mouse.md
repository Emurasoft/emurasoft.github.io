# 向其他应用程序发送按键和鼠标操作 {{win}}

宏可以用 [`Shell` 对象](../macro/shell/index) 的 [`SendKeys` 方法](../macro/shell/send_keys) 向其他应用程序发送按键和鼠标操作。这个功能让您能在桌面、浏览器或您最喜欢的应用程序中自动执行特定的任务。程序开发者还可以用这个功能来测试应用程序。

[`Window` 对象](../macro/window/index) 包含的属性能提供有关窗口的几乎所有信息，[`Windows` 集合](../macro/windows/index) 能枚举顶层窗口或某个特定窗口的子窗口。[`Shell` 对象](../macro/shell/index) 还能枚举或查找顶层窗口。

EmEditor 不能录制在其他应用程序中进行的按键和鼠标操作。宏的这个部分需要您自己编写。
