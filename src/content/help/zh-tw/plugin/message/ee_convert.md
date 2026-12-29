# EE\_CONVERT

轉換字元。您能明確地傳送該訊息。
[Editor\_Convert](../macro/editor_convert) 內嵌函式則會改為傳送 [EE\_CONVERT\_EX](ee_convert_ex) 訊息。

```cpp
EE_CONVERT
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szChars;
```

## 參數

`nFlags`

請指定從 FLAG\_MAKE\_LOWER 到 FLAG\_HTML\_TO\_TEXT 的其中一個值。這些值不能互相組合。您可以將該值與 FLAG\_CONVERT\_SELECT\_ALL 及其後的值組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 轉換為小寫字元。 |
| FLAG\_MAKE\_UPPER | 轉換為大寫字元。 |
| FLAG\_HAN\_TO\_ZEN | 轉換為全形字元。 |
| FLAG\_ZEN\_TO\_HAN | 轉換為半形字元。 |
| FLAG\_CAPITALIZE | 每一個單字的首字母大寫。 |
| FLAG\_MAKE\_LOWER\_L | 轉換為小寫字元（與地區設定相關）。支援 21.4 或之後的版本。 |
| FLAG\_MAKE\_UPPER\_L | 轉換為大寫字元（與地區設定相關）。支援 21.4 或之後的版本。 |
| FLAG\_CAPITALIZE\_L | 將每個單字的首字母大寫（與地區設定相關）。支援 21.4 或之後的版本。 |
| FLAG\_NORM\_FORM\_C | 正規化為正規化形式 C。支援 19.8 或之後的版本。 |
| FLAG\_NORM\_FORM\_D | 正規化為正規化形式 D。支援 19.8 或之後的版本。 |
| FLAG\_NORM\_FORM\_KC | 正規化為正規化形式 KC。支援 19.8 或之後的版本。 |
| FLAG\_NORM\_FORM\_KD | 正規化為正規化形式 KD。支援 19.8 或之後的版本。 |
| FLAG\_TRIM\_RIGHT | 刪除行尾的空白。支援 21.4 或之後的版本。 |
| FLAG\_TRIM\_LEFT | 刪除行首的空白。支援 21.4 或之後的版本。 |
| FLAG\_INDENT | 縮排各行。支援 24.0 或之後的版本。 |
| FLAG\_UNINDENT | 取消縮排各行。支援 24.0 或之後的版本。 |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | 編碼為 HTML 字元參考。支援 21.3 或之後的版本。 |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | 編碼為 HTML 字元實體參考。支援 21.3 或之後的版本。 |
| FLAG\_DECODE\_HTML\_CHAR\_REF | 解碼 HTML 字元參考。支援 21.3 或之後的版本。 |
| FLAG\_ENCODE\_UCN | 編碼為通用字元名稱 (UCN)。支援 21.3 或之後的版本。 |
| FLAG\_DECODE\_UCN | 解碼通用字元名稱 (UCN)。支援 21.3 或之後的版本。 |
| FLAG\_ENCODE\_PERCENT | 以百分比編碼進行編碼。支援 21.3 或之後的版本。 |
| FLAG\_ENCODE\_PERCENT\_UTF8 | 以百分比編碼進行編碼 (UTF-8)。支援 21.3 或之後的版本。 |
| FLAG\_DECODE\_PERCENT | 解碼百分比編碼。支援 21.3 或之後的版本。 |
| FLAG\_DECODE\_PERCENT\_UTF8 | 解碼百分比編碼 (UTF-8)。支援 21.3 或之後的版本。 |
| FLAG\_ENCODE\_BASE64 | 以 Base64 進行編碼。支援 21.4 或之後的版本。 |
| FLAG\_ENCODE\_BASE64\_UTF8 | 以 Base64 進行編碼 (UTF-8)。支援 21.4 或之後的版本。 |
| FLAG\_DECODE\_BASE64 | 解碼 Base64。支援 21.4 或之後的版本。 |
| FLAG\_DECODE\_BASE64\_UTF8 | 解碼 Base64 (UTF-8)。支援 21.4 或之後的版本。 |
| FLAG\_DECODE\_MIME\_BASE64 | 解碼 MIME Base64。支援 22.5.1 或之後的版本。 |
| FLAG\_MARKDOWN\_TO\_HTML | 將 Markdown 轉換為 HTML。支援 25.0 或之後的版本。 |
| FLAG\_HTML\_TO\_MARKDOWN | 將 HTML 轉換為 Markdown。支援 25.0 或之後的版本。 |
| FLAG\_MARKDOWN\_TO\_TEXT | 將 Markdown 轉換為純文字。支援 25.0 或之後的版本。 |
| FLAG\_HTML\_TO\_TEXT | 將 HTML 轉換為純文字。支援 25.0 或之後的版本。 |
| FLAG\_CONVERT\_SELECT\_ALL | 轉換整個文字。如果沒有設定該旗標，EE\_CONVERT 僅轉換選取範圍內的字元。 |
| FLAG\_CONVERT\_KATA | 轉換片假名。 |
| FLAG\_CONVERT\_ALPHANUMERIC | 轉換字母和數字字元。 |
| FLAG\_CONVERT\_MARK | 轉換標記。 |
| FLAG\_CONVERT\_SPACE | 轉換空白。 |
| FLAG\_CONVERT\_KANA\_MARK | 轉換假名標記。 |
| FLAG\_CONVERT\_CUSTOM | 當指定 FLAG\_HAN\_TO\_ZEN 或 FLAG\_ZEN\_TO\_HAN 時，szChars 參數指定應轉換哪些單個字元。如果指定了此值，則還必須指定 szChars 參數，並忽略 FLAG\_CONVERT\_KATA，FLAG\_CONVERT\_ALPHANUMERIC，FLAG\_CONVERT\_MARK，FLAG\_CONVERT\_SPACE，FLAG\_CONVERT\_KANA\_MARK 的值。支援 19.1 或之後的版本。 |
| FLAG\_JAPANESE\_YEN | 將 U+005C（反斜線）轉換為 U+FFE5（全形日幣標記），反之亦然。 |
| FLAG\_KOREAN\_WON | 將 U+005C（反斜線）轉換為 U+FFE6（全形韓幣標記），反之亦然。 |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | 將 U+0027（縮寫符號）轉換為 U+2019（右單引號），反之亦然。支援 19.1 或之後的版本。 |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | 將 U+0022（引號）轉換為 U+201D（右雙引號），反之亦然。支援 19.1 或之後的版本。 |

如果指定了 FLAG\_HAN\_TO\_ZEN 或 FLAG\_ZEN\_TO\_HAN，還必須指定 FLAG\_CONVERT\_KATA、FLAG\_CONVERT\_ALPHANUMERIC、FLAG\_CONVERT\_MARK、FLAG\_CONVERT\_SPACE、FLAG\_CONVERT\_KANA\_MARK 和 FLAG\_CONVERT\_CUSTOM 中的一個或多個。否則，轉換會失敗。

`szChars`

如果指定了 FLAG\_CONVERT\_CUSTOM，則可以設定要轉換的單個全形字元的組合。 如果不使用，請將此參數設定為 NULL。

## 返回值

如果訊息成功，返回值為非零值。如果該訊息不成功，返回值為零。即使沒有任何變更，訊息也會成功。如果文件為唯讀，或沒有選取任何內容且未指定 FLAG\_CONVERT\_SELECT\_ALL，訊息會失敗。如果沒有選取任何內容，FLAG\_INDENT 和 FLAG\_UNINDENT 會轉換目前的行。在快速檢視模式中，此訊息一律會失敗。請改用 [EE\_CONVERT\_EX](ee_convert_ex) 訊息。
