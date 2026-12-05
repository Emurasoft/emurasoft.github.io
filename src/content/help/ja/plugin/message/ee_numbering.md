# EE\_NUMBERING

カーソル位置または垂直選択に番号を挿入します。このメッセージを直接送るか、または
[Editor\_Numbering インライン関数](../macro/editor_numbering) を使うことができます。

```cpp
EE_NUMBERING
wParam = (WPARAM)(NUMBERING_INFO*)pNI;
lParam = 0;
```

## パラメーター

`pUNI`

[NUMBERING\_INFO 構造体](../structure/numbering_info) へのポインターを指定します。

## 戻り値

成功すると 0 を返します。

## バージョン

Version 19.1 以上で利用できます。
