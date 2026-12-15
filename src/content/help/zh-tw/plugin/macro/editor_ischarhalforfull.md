# Editor\_IsCharHalfOrFull

決定以（1）UTF-16字元值或（2）純量值表示的指定字元是半形還是全形字元。（3）它也可以計算指定字串的總寬度。您能直接用該內嵌函式或明確地發送
[EE\_IS\_CHAR\_HALF\_OR\_FULL](../message/ee_is_char_half_or_full) 消息。

```cpp
(1) int Editor_IsCharHalfOrFull( HWND hwnd, WCHAR ch );
(2) int Editor_IsCharHalfOrFull( HWND hwnd, UINT nScalar );
(3) INT_PTR Editor_IsCharHalfOrFull( HWND hwnd, LPCWSTR pStr, INT_PTR cchStr );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`ch`

（1）表示為 UTF-16 字元值的要查詢的 Unicode 字元。

`nScalar`

(2) 表示為純量值的要查詢的 Unicode 字元。

`pStr`

(3) 要查詢的 UTF-16 字串。

`cchStr`

(3) 要查詢的字串的長度，以 UTF-16 字元數為單位。

## 返回值

(1) 返回 1 如果 `ch` 是一個半形字元，或返回 2 如果 `ch` 是一個全形字元或是一個或高或低的代理項字元。如果指定的字元不提前字元位置，它可能會返回 0。

(2) 返回 1 如果 `nScalar` 是一個半形字元，或返回 2 如果 `nScalar` 是一個全形字元。如果指定的字元不提前字元位置，它可能會返回 0。

(3) 返回指定字串和長度的總寬度數。
