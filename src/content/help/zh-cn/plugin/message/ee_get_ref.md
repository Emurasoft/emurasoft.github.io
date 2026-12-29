# EE\_GET\_REF

检索一个指定插件的引用计数。你能明确地发送该消息或用
[Editor\_GetRef](../macro/editor_getref) 内联函数。

```cpp
EE_GET_REF
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## 参数

`atom`

指定插件文件名（例如 `WordCount.dll`）的全局 atom (`GlobalAddAtom`)。如果插件不直接位于 PlugIns 文件夹中，请使用相对于该文件夹的路径。

## 返回值

返回值是一个指定插件的引用计数。如果返回值小于或等于零，指定的插件能从 EmEditor 上安全卸载。
