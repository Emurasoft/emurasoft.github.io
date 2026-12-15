# Editor\_ShowTip

显示或隐藏工具提示。你能直接用该内联函数或明确地发送 [EE\_SHOW\_TIP](../message/ee_show_tip) 消息。

```cpp
void Editor_ShowTip( HWND hwnd, TIP_INFO* pTipInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pTipInfo`

指针指向 [TIP\_INFO](../structure/tip_info) 结构。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 16.9 或之后的版本。
