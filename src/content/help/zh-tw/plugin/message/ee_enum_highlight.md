# EE\_ENUM\_HIGHLIGHT

列舉醒目提示的字串。您能明確地傳送該訊息或用 [Editor\_EnumHighlight](../macro/editor_enumhighlight) 內嵌函式。

```cpp
EE_ENUM_HIGHLIGHT
wParam = (WPARAM) (size_t) cchBuf;
lParam = (LPARAM) (LPWSTR) pBuf;
```

## 參數

`cchBuf`

用字元數指定緩衝區大小。要注意的是兩個空字元會被新增到醒目提示字串清單末尾。如果指定的數值為 0，該訊息會返回需要檢索醒目提示字串清單的大小。

`pBuf`

指定指標指向緩衝區來檢索醒目提示字串清單。在這個緩衝區內，由一個空字元分隔的可用的醒目提示字串清單會被檢索。兩個空字元會被新增到醒目提示字串清單末尾。如果 `cchBuf` 為 0，`pBuf` 可以是 NULL。

每一個字串的第一個字元代表顏色和下列值的組合。

| 值 | 含義 |
| --- | --- |
| 從 0 到 9 | 顏色。用 HIGHLIGHT\_COLOR\_MASK 作為掩碼。 |
| HIGHLIGHT\_WORD | 全詞符合時醒目提示。 |
| HIGHLIGHT\_RIGHT\_SIDE | 醒目提示到選定單字右側。 |
| HIGHLIGHT\_INSIDE\_TAG | 僅在標記內。 |
| HIGHLIGHT\_REG\_EXP | 規則運算式。 |
| HIGHLIGHT\_CASE | 符合大小寫。 |
| HIGHLIGHT\_RIGHT\_ALL | 醒目提示單字與其右側區域。 |

此字元可能為 0，因此空字串不一定是清單的結尾。請讀取到傳回的大小為止。

## 返回值

返回值是檢索醒目提示字串清單的必需大小。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
