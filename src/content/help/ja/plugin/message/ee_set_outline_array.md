# EE\_SET\_OUTLINE\_ARRAY

指定する複数行のアウトラインのレベルを設定します。このメッセージを直接送るか、または
[Editor\_SetOutlineArray インライン関数](../macro/editor_setoutlinearray) を使うことができます。

```cpp
EE_SET_OUTLINE_ARRAY
wParam = (WPARAM) 0;
lParam = (LPARAM) (OUTLINE_ARRAY_INFO*) pOutlineArrayInfo;
```

## パラメーター

`pOutlineArrayInfo`

[OUTLINE\_ARRAY\_INFO](../structure/outline_array_info) 構造体へのポインターを指定します。

## 戻り値

変更が無い場合には FALSE が返されます。それ以外では TRUE が返されます。ディスク モードで開かれた文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) と、高速ビュー モードの文書は変更されません。

EmEditor のアウトライン バーまたはアウトライン ガイドが開いている場合は、EmEditor が自動的にレベルを計算し、設定したレベルを置き換えます。

## バージョン

Version 13 以上で利用できます。
