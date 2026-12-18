# Editor\_AutoFill

對 CSV 文檔執行自動填滿或快速填入操作。您能直接用該內嵌函式或明確地發送 [EE\_AUTOFILL](../message/ee_autofill) 消息。

```cpp
HRESULT Editor_AutoFill( HWND hwnd, AUTOFILL_INFO* pInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pInfo`

指標指向 [AUTOFILL\_INFO](../structure/autofill_info) 結構。

## 返回值

如果消息成功，則返回值可以是以下值的組合。返回值 0 意味著消息無法檢測到模式以完成自動填滿或快速填入操作。負值表示消息失敗。文檔必須處於 CSV 儲存格選取模式，否則返回值為 E\_FAIL。

| 值 | 含義 |
| --- | --- |
| S\_FILL\_COPY | 將源範圍中的值複製到目標範圍，必要時重複。 |
| S\_FILL\_SERIES | 將源範圍中的值作為一數列延伸到目標範圍。 |
| S\_FILL\_FLASH | 執行快速填入操作，即根據檢測到的模式將源範圍中的值延伸到目標範圍。該旗標僅適用於垂直方向。 |

## 支援版本

支援 EmEditor 17.5 或之後的版本。
