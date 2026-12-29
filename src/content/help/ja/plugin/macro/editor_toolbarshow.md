# Editor\_ToolbarShow

カスタム ツール バーの表示/非表示を切り替えます。このインライン関数を直接送るか、または [EE\_TOOLBAR\_SHOW メッセージ](../message/ee_toolbar_show) を使うことができます。

```cpp
BOOL Editor_ToolbarShow( HWND hwnd, UINT nCustomRebarID, BOOL bVisible );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCustomRebarID`

表示または非表示にするツール バーを指定します。EE\_TOOLBAR\_OPEN メッセージからの戻り値になります。

`bVisible`

TRUE を指定するとツール バーが表示され、FALSE を指定するとツール バーが非表示になります。

## 戻り値

メッセージが成功し、かつツール バーの状態が変更されたら TRUE を返します。失敗するか変更がなければ FALSE を返します。

## 例

使用例については、[カスタム ツール バーを作成する (チュートリアル)](../tutorial/toolbar)を参照してください。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
