# Editor\_DocInfoEx

実行中の EmEditor または指定するドキュメントに関する情報を取得または設定を行います。このインライン関数を使うか、または
[EE\_INFO\_EX メッセージ](../message/ee_info_ex) を直接送ることができます。

```cpp
LRESULT Editor_DocInfoEx( HWND hwnd, HEEDOC hDoc, UINT nCmd, LPARAM lParam );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmd`

取得または設定する情報の種類を指定します。指定できるコマンドの一覧は、 [EE\_INFO メッセージ](../message/ee_info) を参照してください。

`hDoc`

操作対象のドキュメントへのハンドルを指定します。NULL を指定すると、現在アクティブなドキュメントが操作対象になります。 `nCmd` によっては、このフィールドは使用されないこともあります。

`lParam`

`nCmd` によって意味が異なります。

## 戻り値

`nCmd` によって意味が異なります。

## バージョン

Version 21.8 以上で利用できます。
