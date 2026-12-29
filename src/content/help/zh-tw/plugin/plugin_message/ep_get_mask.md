# EP\_GET\_MASK

檢索工具列上外掛程式按鈕的遮罩顏色。

```
EP_GET_MASK
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## 參數

`hwndParent`

EmEditor 框架視窗的視窗控制代碼，或外掛程式設定對話方塊等對話方塊的視窗控制代碼。

`flags`

為一個要檢索的點陣圖指定點陣圖顏色深度。EmEditor 目前只傳送 BITMAP\_24BIT\_COLOR。

| 值 | 含義 |
| --- | --- |
| BITMAP\_24BIT\_COLOR | 24 位色彩 (真彩色) 點陣圖 |
| BITMAP\_256\_COLOR | 256 色點陣圖 |

## 返回值

您必須以 RGB( r, g, b ) 值返回工具列上外掛程式按鈕的遮罩顏色。點陣圖上的遮罩顏色會被取代為工具列的背景色。大點陣圖的遮罩顏色必須與小點陣圖的遮罩顏色相同。目前，您不能為 16 色點陣圖指定遮罩顏色。如果返回值是零，EmEditor 會使用 RGB(192,192,192) 作為預設的遮罩顏色。

如果使用[框架](../framework/index)，則無需處理此訊息，只需在類別中設定 `_MASK_TRUE_COLOR`。請參閱[所需的成員變數](../member_variables/index)。

## 範例

如果不使用框架，請將以下幾行加入[不使用框架的外掛程式 (教學)](../tutorial/no_framework)中 `PlugInProc` 的 `switch` 陳述式。

```cpp
case EP_GET_MASK:
	return RGB( 255, 255, 255 );
```
