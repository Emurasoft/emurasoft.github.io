# EE\_FREE

释放一个指定的插件。你能明确地发送该消息或用 [Editor\_Free](../macro/editor_free) 内联函数。

EmEditor 不会检查插件的引用计数。如果其他插件可能正在使用该插件，请先用 [EE\_GET\_REF](ee_get_ref) 检查引用计数。插件不得释放自身。

```cpp
EE_FREE
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## 参数

`atom`

指定插件文件名（例如 `WordCount.dll`）的全局 atom (`GlobalAddAtom`)。如果插件不直接位于 PlugIns 文件夹中，请使用相对于该文件夹的路径。

## 返回值

如果插件被释放，返回值是 TRUE。如果插件没有被释放，返回值是 FALSE。
