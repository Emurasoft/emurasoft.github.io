# Editor\_DocSetConfigA

指定する文書に選択されている構成の名前をANSI文字列で設定します。このインライン関数を使うか、または
[EE\_SET\_CONFIGA メッセージ](../message/ee_set_configa) を直接送ることができます。

```cpp
BOOL Editor_DocSetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となる文書の 0 を基底とするインデックスを指定します。-1 を指定すると、現在アクティブな文書を対象とします。

`szConfigName`

構成の名前を指定します。

## 戻り値

指定した構成が存在して選択された場合は TRUE を返します。そうでなければ FALSE を返します。

## バージョン

Version 5.00 以上で利用できます。
