# EE\_SET\_CONFIGA

ANSI文字列で指定する名前の構成に変更します。このメッセージを直接送るか、 [Editor\_DocSetConfigA インライン関数](../macro/editor_docsetconfiga)、または
[Editor\_SetConfigA インライン関数](../macro/editor_setconfiga) を使うことができます。

```cpp
EE_SET_CONFIGA
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPCSTR) szConfigName;
```

## パラメーター

`iDoc`

対象となる文書のタブのインデックスを指定します。タブの分割ウィンドウに 2 つの文書がある場合は、アクティブな文書を対象とします。wParam の上位ワードには 1 を基底とするインデックスを指定します。wParam の上位ワードが 0 の場合、現在アクティブな文書を対象とします。

`szConfigName`

構成の名前を指定します。

## 戻り値

構成が存在して選択された場合は TRUE を返します。それ以外の場合は FALSE を返します。

## バージョン

Version 4.00 以上で利用できます。ただし、iDoc パラメーターは Version 5.00 以上で利用できます。
