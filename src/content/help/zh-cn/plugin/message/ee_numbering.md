# EE\_NUMBERING

在光标位置或垂直选择处，插入编号。你能明确地发送该消息或用 [Editor\_Numbering 内联函数](../macro/editor_numbering)。

```cpp
EE_NUMBERING
wParam = (WPARAM)(NUMBERING_INFO*)pNI;
lParam = 0;
```

## 参数

`pNI`

指定指针指向 [NUMBERING\_INFO 结构](../structure/numbering_info)。`cbSize` 成员必须为 sizeof(NUMBERING\_INFO)；否则，该消息不执行任何操作并返回零。

## 返回值

返回值是 HRESULT：如果消息成功，则为 S\_OK (0)；如果失败，则为错误值。

## 版本

支持 EmEditor Professional 19.1 或之后的版本。
