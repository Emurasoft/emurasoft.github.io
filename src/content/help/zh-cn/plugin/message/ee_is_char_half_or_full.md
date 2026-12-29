# EE\_IS\_CHAR\_HALF\_OR\_FULL

判断以（1）UTF-16字符值或（2）标量值表示的指定字符是半角还是全角字符。（3）它也可以计算指定字符串的总宽度。你可以明确地发送该消息或使用 [Editor\_IsCharHalfOrFull](../macro/editor_ischarhalforfull) 内联函数。

```cpp
(1) EE_IS_CHAR_HALF_OR_FULL
(WCHAR)wParam = ch
(int)lParam = 0
```

```cpp
(2) EE_IS_CHAR_HALF_OR_FULL
(UINT)wParam = nScalar
(int)lParam = -1
```

```cpp
(3) EE_IS_CHAR_HALF_OR_FULL
(INT_PTR)wParam = cchStr
(LPCWSTR)lParam = pStr
```

## 参数

`ch`

（1）表示为 UTF-16 字符值的要查询的 Unicode 字符。

`nScalar`

(2) 表示为标量值的要查询的 Unicode 字符。

`pStr`

(3) 要查询的 UTF-16 字符串。制表符计为 1。

`cchStr`

(3) 要查询的字符串的长度，以字符为单位。

## 返回值

(1) 如果 `ch` 是半角字符，返回 1；如果 `ch` 是全角字符，或者是高位或低位代理项字符，返回 2。如果指定的字符不会使字符位置前进，它可能会返回 0。

(2) 如果 `nScalar` 是半角字符，返回 1；如果 `nScalar` 是全角字符，返回 2。如果指定的字符不会使字符位置前进，它可能会返回 0。

(3) 返回指定字符串和长度的总宽度数。
