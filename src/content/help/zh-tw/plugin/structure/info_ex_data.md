# INFO\_EX\_DATA

用於 [**EE\_INFO\_EX** 消息](../message/ee_info_ex)。

```cpp
typedef struct _INFO_EX_DATA {
	UINT cbSize;
	UINT nCmd;
	HEEDOC hDoc;
	LPARAM lParam;
} INFO_EX_DATA;
```

## 欄位

`cbSize`

必須是 sizeof(INFO\_EX\_DATA)。

`nCmd`

指定要檢索或設定的參數。請參閱 [**EE\_INFO** 消息](../message/ee_info) 的命令清單。

`hDoc`

指定目標文檔的控制代碼。如果指定 NULL，則目前使用中的文檔將成為目標。根據 `nCmd`，也有可能不使用該欄位。

`lParam`

取決於指定的參數。

## 版本

支援 EmEditor Professional v21.8 或之後的版本。
