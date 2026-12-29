# EP\_GET\_BITMAP

檢索顯示在工具列上的外掛程式的點陣圖資源 ID，包括各種大小和顏色深度。

```
EP_GET_BITMAP
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## 參數

`hwndParent`

EmEditor 框架視窗的視窗控制代碼，或外掛程式設定對話方塊等對話方塊的視窗控制代碼。

`flags`

指定要檢索的一個點陣圖的點陣圖大小和顏色深度。它是下列旗標的組合。EmEditor 目前不傳送 BITMAP\_256\_COLOR。

| 值 | 含義 |
| --- | --- |
| BITMAP\_SMALL | 小點陣圖 (16x16 像素) |
| BITMAP\_LARGE | 大點陣圖 (24x24 像素) |
| BITMAP\_16\_COLOR | 16 色點陣圖 |
| BITMAP\_24BIT\_COLOR | 24 位色彩 (真彩色) 點陣圖 |
| BITMAP\_256\_COLOR | 256 色點陣圖 |
| BITMAP\_DEFAULT | 預設狀態點陣圖 |
| BITMAP\_DISABLED | 停用狀態點陣圖 |
| BITMAP\_HOT | 熱態點陣圖 |

## 返回值

您必須為所要求的大小和顏色深度返回一個點陣圖資源 ID。如果返回值是零，EmEditor 會用 GetBitmapID 匯出函式來檢索小 16 色點陣圖。

如果使用[框架](../framework/index)，則無需處理此訊息，只需在類別中設定 `_IDB_BITMAP`、`_IDB_16C_24`、`_IDB_TRUE_...`。請參閱[所需的成員變數](../member_variables/index)。

## 範例

如果不使用框架，請將以下幾行加入[不使用框架的外掛程式 (教學)](../tutorial/no_framework)中 `PlugInProc` 的 `switch` 陳述式。`IDB_ICON_16` 和 `IDB_ICON_24` 是資源檔中 16 x 16 像素和 24 x 24 像素的點陣圖。

```cpp
case EP_GET_BITMAP:
	return ( wParam & BITMAP_LARGE ) ? IDB_ICON_24 : IDB_ICON_16;
```
