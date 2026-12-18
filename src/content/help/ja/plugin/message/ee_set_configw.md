# EE\_SET\_CONFIGW

選択されている構成の名前をUnicode文字列で設定します。このメッセージを直接送るか、 [Editor\_DocSetConfigW インライン関数](../macro/editor_docsetconfigw)、または
[Editor\_SetConfigW インライン関数](../macro/editor_setconfigw) を使うことができます。

```cpp
EE_SET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## パラメーター

`iDoc`

対象となる文書のインデックスを指定します。wParam の上位ワードには 1 を基底とするインデックスを指定します。wParam の上位ワードが 0 の場合、現在アクティブな文書を対象とします。

`szConfigName`

構成の名前を指定します。

## 戻り値

構成が存在して選択された場合は TRUE を返します。それ以外の場合は FALSE を返します。

## バージョン

Version 3.00 以上で利用できます。ただし、iDoc パラメーターは Version 5.00 以上で利用できます。
