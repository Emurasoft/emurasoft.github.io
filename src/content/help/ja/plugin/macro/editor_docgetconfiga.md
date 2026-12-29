# Editor\_DocGetConfigA

指定する文書に選択されている構成の名前をANSI文字列で取得します。このインライン関数を使うか、または
[EE\_GET\_CONFIGA](../message/ee_get_configa) メッセージを直接送ることができます。

```cpp
void Editor_DocGetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となるドキュメントのタブを、0 を基底とするインデックスで指定します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、アクティブなドキュメントを対象とします。-1 を指定すると、現在アクティブなドキュメントを対象とします。

`szConfigName`

構成の名前を取得するバッファーを指定します。バッファーは、ヌル文字 ('\\0') を含めて MAX\_CONFIG\_NAME の長さを確保します。

## 戻り値

戻り値は利用されません。

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
