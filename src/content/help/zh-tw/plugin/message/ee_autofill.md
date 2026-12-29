# EE\_AUTOFILL

對 CSV 文件執行自動填滿或快速填入操作。您可以明確地傳送該訊息或用 [Editor\_AutoFill](../macro/editor_autofill) 內嵌函式。

```cpp
EE_AUTOFILL
wParam = 0;
lParam = (LPARAM) (AUTOFILL_INFO*) pInfo;
```

## 參數

`pInfo`

指標指向 [AUTOFILL\_INFO](../structure/autofill_info) 結構。

## 返回值

如果訊息成功，則返回值可以是以下值的組合。返回值 0 意味著訊息無法檢測到模式以完成自動填滿或快速填入操作。負值表示訊息失敗。文件必須處於 CSV 儲存格選取模式，否則返回值為 E\_FAIL。如果 `pInfo` 為 NULL 或其 `cbSize` 成員無效，返回值為 E\_INVALIDARG。在快速檢視模式中，返回值為 E\_NOTIMPL。

| 值 | 含義 |
| --- | --- |
| S\_FILL\_COPY | 將來源範圍中的值複製到目標範圍，必要時重複。 |
| S\_FILL\_SERIES | 將來源範圍中的值作為一數列延伸到目標範圍。 |
| S\_FILL\_FLASH | 執行快速填入操作，即根據檢測到的模式將來源範圍中的值延伸到目標範圍。該旗標僅適用於垂直方向。 |

## 版本

支援 EmEditor 17.5 或之後的版本。
