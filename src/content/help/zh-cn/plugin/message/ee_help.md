# EE\_HELP

显示帮助中的指定页面。你能明确地发送该消息或用 [Editor\_Help](../macro/editor_help) 内联函数。

```cpp
EE_HELP
wParam = 0
(LPCWSTR)lParam = szPageURL
```

## 参数

`szPageURL`

指定帮助页面相对于帮助顶层的路径，例如 `plugin/index.html`。不能使用完整的 URL。如果此参数为 NULL，则显示帮助的首页。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
