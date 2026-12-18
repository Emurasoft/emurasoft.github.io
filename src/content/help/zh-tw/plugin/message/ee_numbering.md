# EE\_NUMBERING

在游標位置或垂直選取處，插入編號。您能明確地發送該消息或用 [Editor\_Numbering 內嵌函式](../macro/editor_numbering)。

```cpp
EE_NUMBERING
wParam = (WPARAM)(NUMBERING_INFO*)pNI;
lParam = 0;
```

## 參數

`pNI`

指定指標指向 [NUMBERING\_INFO 結構](../structure/numbering_info)。`cbSize` 成員必須為 sizeof(NUMBERING\_INFO)；否則，該消息不執行任何動作並返回零。

## 返回值

返回值是 HRESULT：如果消息成功，為 S\_OK (0)，如果失敗，則為錯誤值。

## 版本

支援 EmEditor Professional 19.1 或之後的版本。
