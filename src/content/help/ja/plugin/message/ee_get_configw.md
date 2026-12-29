# EE\_GET\_CONFIGW

選択されている構成の名前をUnicode文字列で取得します。このメッセージを直接送るか、 [Editor\_DocGetConfigW インライン関数](../macro/editor_docgetconfigw)、または
[Editor\_GetConfigW インライン関数](../macro/editor_getconfigw) を使うことができます。

タブの桁数など、構成のプロパティを読み取る方法については、[EmEditor の設定を取得、変更する (チュートリアル)](../tutorial/editor_settings)を参照してください。

```cpp
EE_GET_CONFIGW
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPWSTR) szConfigName;
```

## パラメーター

`iDoc`

対象となる文書のタブのインデックスを指定します。タブの分割ウィンドウに 2 つの文書がある場合は、アクティブな文書を対象とします。wParam の上位ワードには 1 を基底とするインデックスを指定します。wParam の上位ワードが 0 の場合、現在アクティブな文書を対象とします。

`szConfigName`

構成の名前を取得するバッファーを指定します。バッファーは、ヌル文字 ('\\0') を含めて MAX\_CONFIG\_NAME の長さ(文字数)を確保します。

## 戻り値

戻り値は利用されません。
