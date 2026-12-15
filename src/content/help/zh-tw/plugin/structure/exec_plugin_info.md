# EXEC\_PLUGIN\_INFO

用於 [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) 消息。

```cpp
typedef struct _EXEC_PLUGIN_INFO {
	UINT cbSize;
	LONG nFlags;
	LPCWSTR pszName;
	WPARAM wParam;
	LPARAM lParam;
	LONG_PTR nResult;
} EXEC_PLUGIN_INFO;
```

## 欄位

`cbSize`

指定該結構的大小，sizeof( EXEC\_PLUGIN\_INFO )。

`nFlags`

指定一個下列值的組合。PLUGIN\_FLAG\_EXEC\_COMMAND，PLUGIN\_FLAG\_USER\_MSG，和 PLUGIN\_FLAG\_QUERY\_STATUS 只能指定其中一個。

|     |     |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | 如同選擇外掛程式命令一樣運行外掛程式。如果指定該值，那么忽略 wParam 和 lParam 參數。 |
| PLUGIN\_FLAG\_USER\_MSG | 用 wParam 和 lParam 參數發送消息至外掛程式。 |
| PLUGIN\_FLAG\_QUERY\_STATUS | 檢索外掛程式狀態。如果指定該值，那么忽略 wParam 和 lParam 參數。 |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | pszName 包含檔案的完整路徑。如果不指定這個標志，外掛程式一定要在預設外掛程式資料夾中，即 EmEditor 安裝資料夾中的 PlugIns 子資料夾中。 |

`pszName`

指定外掛程式檔案名。

`wParam`

指定第一個送至外掛程式的參數。參數的含義取決于外掛程式。

`lParam`

指定第二個送至外掛程式的參數。參數的含義取決于外掛程式。

`nResult`

接收結果。如果指定 PLUGIN\_FLAG\_USER\_MSG，這是外掛程式返回的值。如果指定 PLUGIN\_FLAG\_QUERY\_STATUS，這是下列值的組合。否則，這是 0。

|     |     |
| --- | --- |
| STATUS\_ENABLED | 外掛程式命令被啟用。 |
| STATUS\_LATCHED | 外掛程式命令被勾選。 |

## 版本

支持 EmEditor Professional 15.5 或之後的版本。
