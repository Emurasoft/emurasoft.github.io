# Editor\_DocGetConfigW

現在アクティブな選択されている構成の名前をUnicode文字列で取得します。このインライン関数を使うか、または
[EE\_GET\_CONFIGW](../message/ee_get_configw) メッセージを直接送ることができます。

```cpp
void Editor_DocGetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となる文書の 0 を基底とするインデックスを指定します。-1 を指定すると、現在アクティブな文書を対象とします。

`szConfigName`

構成の名前を取得するバッファーを指定します。バッファーは、ヌル文字 ('\\0') を含めて MAX\_CONFIG\_NAME の長さ(文字数)を確保します。

## 戻り値

戻り値は利用されません。

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
