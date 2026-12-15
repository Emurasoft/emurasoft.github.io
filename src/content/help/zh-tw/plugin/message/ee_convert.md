# EE\_CONVERT

轉換字符。您能明確地發送該消息。
[Editor\_Convert](../macro/editor_convert) 內嵌函式則會改為發送 [EE\_CONVERT\_EX](ee_convert_ex) 消息。

```cpp
EE_CONVERT
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szChars;
```

## 參數

`nFlags`

您能指定下列數值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 轉換為小寫字符。 |
| FLAG\_MAKE\_UPPER | 轉換為大寫字符。 |
| FLAG\_HAN\_TO\_ZEN | 轉換為全角字符。 |
| FLAG\_ZEN\_TO\_HAN | 轉換為半角字符。 |
| FLAG\_CAPITALIZE | 每一個單詞的首字母大寫。 |
| FLAG\_MAKE\_LOWER\_L | 轉換為小寫字元（與地區設定相關）。 |
| FLAG\_MAKE\_UPPER\_L | 轉換為大寫字元（與地區設定相關）。 |
| FLAG\_CAPITALIZE\_L | 將每個單字的首字母大寫（與地區設定相關）。 |
| FLAG\_NORM\_FORM\_C | 正規化為正規化形式 C。 |
| FLAG\_NORM\_FORM\_D | 正規化為正規化形式 D。 |
| FLAG\_NORM\_FORM\_KC | 正規化為正規化形式 KC。 |
| FLAG\_NORM\_FORM\_KD | 正規化為正規化形式 KD。 |
| FLAG\_TRIM\_RIGHT | 刪除行尾的空白。 |
| FLAG\_TRIM\_LEFT | 刪除行首的空白。 |
| FLAG\_INDENT | 縮排各行。 |
| FLAG\_UNINDENT | 取消縮排各行。 |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | 編碼為 HTML 字元參考。 |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | 編碼為 HTML 字元實體參考。 |
| FLAG\_DECODE\_HTML\_CHAR\_REF | 解碼 HTML 字元參考。 |
| FLAG\_ENCODE\_UCN | 編碼為通用字元名稱 (UCN)。 |
| FLAG\_DECODE\_UCN | 解碼通用字元名稱 (UCN)。 |
| FLAG\_ENCODE\_PERCENT | 以百分比編碼進行編碼。 |
| FLAG\_ENCODE\_PERCENT\_UTF8 | 以百分比編碼進行編碼 (UTF-8)。 |
| FLAG\_DECODE\_PERCENT | 解碼百分比編碼。 |
| FLAG\_DECODE\_PERCENT\_UTF8 | 解碼百分比編碼 (UTF-8)。 |
| FLAG\_ENCODE\_BASE64 | 以 Base64 進行編碼。 |
| FLAG\_ENCODE\_BASE64\_UTF8 | 以 Base64 進行編碼 (UTF-8)。 |
| FLAG\_DECODE\_BASE64 | 解碼 Base64。 |
| FLAG\_DECODE\_BASE64\_UTF8 | 解碼 Base64 (UTF-8)。 |
| FLAG\_DECODE\_MIME\_BASE64 | 解碼 MIME Base64。 |
| FLAG\_MARKDOWN\_TO\_HTML | 將 Markdown 轉換為 HTML。 |
| FLAG\_HTML\_TO\_MARKDOWN | 將 HTML 轉換為 Markdown。 |
| FLAG\_MARKDOWN\_TO\_TEXT | 將 Markdown 轉換為純文字。 |
| FLAG\_HTML\_TO\_TEXT | 將 HTML 轉換為純文字。 |
| FLAG\_CONVERT\_SELECT\_ALL | 轉換整個文本。如果沒有設置該標志，EE\_CONVERT 僅轉換選區內的字符。 |
| FLAG\_CONVERT\_KATA | 轉換片假名。 |
| FLAG\_CONVERT\_ALPHANUMERIC | 轉換字母和數字字符。 |
| FLAG\_CONVERT\_MARK | 轉換標記。 |
| FLAG\_CONVERT\_SPACE | 轉換空白。 |
| FLAG\_CONVERT\_KANA\_MARK | 轉換假名標記。 |
| FLAG\_CONVERT\_CUSTOM | 當指定 FLAG\_HAN\_TO\_ZEN 或 FLAG\_ZEN\_TO\_HAN 時，szChars 參數指定應轉換哪些單個字元。如果指定了此值，則還必須指定 szChars 參數，並忽略 FLAG\_CONVERT\_KATA，FLAG\_CONVERT\_ALPHANUMERIC，FLAG\_CONVERT\_MARK，FLAG\_CONVERT\_SPACE，FLAG\_CONVERT\_KANA\_MARK 的值。 |
| FLAG\_JAPANESE\_YEN | 將 U+005C（反斜線）轉換為 U+FFE5（全形日幣標記），反之亦然。 |
| FLAG\_KOREAN\_WON | 將 U+005C（反斜線）轉換為 U+FFE6（全形韓幣標記），反之亦然。 |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | 將 U+0027（縮寫符號）轉換為 U+2019（右單引號），反之亦然。 |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | 將 U+0022（引號）轉換為 U+201D（右雙引號），反之亦然。 |

`szChars`

如果指定了 FLAG\_CONVERT\_CUSTOM，則可以設定要轉換的單個全形字元的組合。 如果不使用，請將此參數設定為 NULL。

## 返回值

如果消息成功，返回值為非零值。如果該消息不成功，返回值為零。
