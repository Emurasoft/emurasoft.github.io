# Editor\_CustomBarClose

カスタム バーを閉じます。このインライン関数を使うか、または [EE\_CUSTOM\_BAR\_CLOSE メッセージ](../message/ee_custom_bar_close) を直接送ることができます。

```cpp
BOOL Editor_CustomBarClose( HWND hwnd, UINT nCustomBarID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`nCustomBarID`

カスタム バー ID を指定します。この値は、Editor\_CustomBarOpen インライン関数を送ったときの戻り値です。

## 戻り値

成功すると TRUE を、失敗すると FALSE を返します。

## 例

使用例については、[カスタム バーを作成する (チュートリアル)](../tutorial/custom_bar)を参照してください。

## バージョン

Version 6.00 以上で利用できます。
