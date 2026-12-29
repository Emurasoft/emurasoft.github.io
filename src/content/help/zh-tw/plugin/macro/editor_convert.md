# Editor\_Convert

轉換字元。您能直接用該內嵌函式或明確地傳送
[EE\_CONVERT](../message/ee_convert) 或 [EE\_CONVERT\_EX](../message/ee_convert_ex) 訊息。

```cpp
BOOL Editor_Convert( HWND hwnd, UINT nFlags, LPCWSTR szChars = NULL, LPCWSTR pszSeparator = NULL, UINT nSortFlags = 0, LPCWSTR pszLocale = NULL );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

請指定從 FLAG\_MAKE\_LOWER 到 FLAG\_SORT\_SPLIT\_STRINGS 的其中一個值。這些值不能互相組合。您可以將該值與 FLAG\_CONVERT\_SELECT\_ALL 及其後的值組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 轉換為小寫字元。 |
| FLAG\_MAKE\_UPPER | 轉換為大寫字元。 |
| FLAG\_HAN\_TO\_ZEN | 轉換為全形字元。 |
| FLAG\_ZEN\_TO\_HAN | 轉換為半形字元。 |
| FLAG\_CAPITALIZE | 大寫每一個單字的第一個字母。 |
| FLAG\_MAKE\_LOWER\_L | 轉換為小寫字元（與地區設定相關）。 |
| FLAG\_MAKE\_UPPER\_L | 轉換為大寫字元（與地區設定相關）。 |
| FLAG\_CAPITALIZE\_L | 將每個單字的首字母大寫（與地區設定相關）。 |
| FLAG\_NORM\_FORM\_C | 正規化為正規化形式 C (NFC)。 |
| FLAG\_NORM\_FORM\_D | 正規化為正規化形式 D (NFD)。 |
| FLAG\_NORM\_FORM\_KC | 正規化為正規化形式 KC (NFKC)。 |
| FLAG\_NORM\_FORM\_KD | 正規化為正規化形式 KD (NFKD)。 |
| FLAG\_TRIM\_RIGHT | 刪除行尾空格。 |
| FLAG\_TRIM\_LEFT | 刪除行首空格。 |
| FLAG\_INDENT | 縮排選取的行。支援 24.0 或之後的版本。 |
| FLAG\_UNINDENT | 取消縮排選取的行。支援 24.0 或之後的版本。 |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | 將字元編碼為 HTML 字元參照。 |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | 將字元編碼為 HTML 字元實體參照。 |
| FLAG\_DECODE\_HTML\_CHAR\_REF | 解碼 HTML 字元參照。 |
| FLAG\_ENCODE\_UCN | 將字元編碼為通用字元名稱。 |
| FLAG\_DECODE\_UCN | 解碼通用字元名稱。 |
| FLAG\_ENCODE\_PERCENT | 以百分比編碼對字元進行編碼。 |
| FLAG\_ENCODE\_PERCENT\_UTF8 | 以 UTF-8 的百分比編碼對字元進行編碼。 |
| FLAG\_DECODE\_PERCENT | 解碼百分比編碼。 |
| FLAG\_DECODE\_PERCENT\_UTF8 | 解碼 UTF-8 的百分比編碼。 |
| FLAG\_ENCODE\_BASE64 | 以 Base64 編碼。 |
| FLAG\_ENCODE\_BASE64\_UTF8 | 以 UTF-8 的 Base64 編碼。 |
| FLAG\_DECODE\_BASE64 | 解碼 Base64。 |
| FLAG\_DECODE\_BASE64\_UTF8 | 解碼 UTF-8 的 Base64。 |
| FLAG\_DECODE\_MIME\_BASE64 | 解碼 MIME Base64。支援 22.5.1 或之後的版本。 |
| FLAG\_MARKDOWN\_TO\_HTML | 將 Markdown 轉換為 HTML。支援 25.0 或之後的版本。 |
| FLAG\_HTML\_TO\_MARKDOWN | 將 HTML 轉換為 Markdown。支援 25.0 或之後的版本。 |
| FLAG\_MARKDOWN\_TO\_TEXT | 將 Markdown 轉換為純文字。支援 25.0 或之後的版本。 |
| FLAG\_HTML\_TO\_TEXT | 將 HTML 轉換為純文字。支援 25.0 或之後的版本。 |
| FLAG\_SORT\_SPLIT\_STRINGS | 以 `pszSeparator` 參數分割選取範圍中的字串，並依 `nSortFlags` 參數的指定，對分割後的字串進行排序或刪除重複。`pszSeparator` 不能為空，且 `nSortFlags` 必須包含 SORT\_ENABLED 或 SORT\_DELETE\_DUPLICATE。 |
| FLAG\_CONVERT\_SELECT\_ALL | 轉換整個文字。如果沒有設定該旗標，EE\_CONVERT 只會轉換選取部分的字元。 |
| FLAG\_CONVERT\_KATA | 轉換片假名。 |
| FLAG\_CONVERT\_ALPHANUMERIC | 轉換字母和數字字元。 |
| FLAG\_CONVERT\_MARK | 轉換標記。 |
| FLAG\_CONVERT\_SPACE | 轉換空白。 |
| FLAG\_CONVERT\_KANA\_MARK | 轉換假名標記。 |
| FLAG\_CONVERT\_CUSTOM | 當指定 FLAG\_HAN\_TO\_ZEN 或 FLAG\_ZEN\_TO\_HAN 時，szChars 參數指定應轉換哪些單個字元。如果指定了此值，則還必須指定 szChars 參數，並忽略 FLAG\_CONVERT\_KATA，FLAG\_CONVERT\_ALPHANUMERIC，FLAG\_CONVERT\_MARK，FLAG\_CONVERT\_SPACE，FLAG\_CONVERT\_KANA\_MARK 的值。 |
| FLAG\_JAPANESE\_YEN | 將 U+005C（反斜線）轉換為 U+FFE5（全形日幣標記），反之亦然。 |
| FLAG\_KOREAN\_WON | 將 U+005C（反斜線）轉換為 U+FFE6（全形韓幣標記），反之亦然。 |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | 將 U+0027（縮寫符號）轉換為 U+2019（右單引號），反之亦然。 |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | 將 U+0022（引號）轉換為 U+201D（右雙引號），反之亦然。 |

如果指定了 FLAG\_HAN\_TO\_ZEN 或 FLAG\_ZEN\_TO\_HAN，還必須指定 FLAG\_CONVERT\_KATA、FLAG\_CONVERT\_ALPHANUMERIC、FLAG\_CONVERT\_MARK、FLAG\_CONVERT\_SPACE、FLAG\_CONVERT\_KANA\_MARK 和 FLAG\_CONVERT\_CUSTOM 中的一個或多個。否則，轉換會失敗。

`szChars`

如果指定了 FLAG\_CONVERT\_CUSTOM，則可以設定要轉換的單個字元的組合。即使使用 FLAG\_HAN\_TO\_ZEN 轉換為全形字元，也請指定這些字元的全形形式。如果不使用，請將此參數設定為 NULL。

`pszSeparator`

指定一個字串作為分割字串時的分隔符號。只有在指定了 FLAG\_SORT\_SPLIT\_STRINGS 時才會使用此參數。

`nSortFlags`

只有在指定了 FLAG\_SORT\_SPLIT\_STRINGS 時才會使用此參數。您可以指定以下值的組合。必須指定 SORT\_ENABLED 以對分割字串進行排序，可以與其他旗標合用來指定排序行為。必須指定 SORT\_DELETE\_DUPLICATE 以刪除重複的分割字串。

| 值 | 含義 |
| --- | --- |
| NORM\_IGNORECASE | 忽略大小寫。 |
| NORM\_IGNOREKANATYPE | 平假名和片假名字元相等。 |
| NORM\_IGNORENONSPACE | 忽略非間距字元。 |
| NORM\_IGNORESYMBOLS | 忽略符號。 |
| NORM\_IGNOREWIDTH | 忽略半形和全形字元之間的差別。 |
| SORT\_ASCEND | 按升序排序。如果未指定此旗標，則按降序排序。 |
| SORT\_BINARY\_COMPARISON | 用快速二進位比較來排序。將忽略地區設定資訊。 |
| SORT\_DATE | 對日期和時間進行排序。 |
| SORT\_DELETE\_DUPLICATE | 刪除重複的分割字串。 |
| SORT\_DIGITSASNUMBERS | 即使按字母順序排序，數字也會按數值大小進行排序。 |
| SORT\_ENABLED | 排序分割字串。 |
| SORT\_IGNORE\_PREFIX | 當用數字升序或數字降序命令時，排序時開頭非數字字元會被忽略。 |
| SORT\_IPV4 | 對 IPv4 位址進行排序。 |
| SORT\_IPV6 | 對 IPv6 位址進行排序。 |
| SORT\_LENGTH | 按字元數對字串排序。 |
| SORT\_LENGTH\_VIEW | 當選擇按文字長度排序命令時，全形字元會被視為 2 個字元。 |
| SORT\_NUM | 對數字進行排序。 |
| SORT\_GROUP\_IDENTICAL | 按出現次數排序時，將相同的字串分為一組。必須與 SORT\_OCCURRENCE 一起指定。 |
| SORT\_OCCURRENCE | 按出現次數排序。 |
| SORT\_RANDOM | 隨機排序。 |
| SORT\_REVERSE | 反向排序。 |
| SORT\_STABLE | 使用穩定排序。穩定排序維護記錄的相對順序，但通常較慢。 |
| SORT\_STRINGSORT | 把標點符號視為符號。 |
| SORT\_TEXT | 對文字進行排序。 |
| SORT\_WORDS | 按字數對字串排序。 |

`pszLocale`

指定排序的地區設定資訊。如果該值為空，將使用在自訂對話方塊中「排序」頁面上指定的地區設定資訊。

## 返回值

如果訊息成功，返回值為非零值。如果該訊息不成功，返回值為零。即使沒有任何變更，訊息也會成功。如果文件為唯讀，或沒有選取任何內容且未指定 FLAG\_CONVERT\_SELECT\_ALL，訊息會失敗。如果沒有選取任何內容，FLAG\_INDENT 和 FLAG\_UNINDENT 會轉換目前的行。

## 範例

以下範例會將選取的文字轉換為大寫。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Convert( hwndView, FLAG_MAKE_UPPER );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 22.1 或之後的版本。
