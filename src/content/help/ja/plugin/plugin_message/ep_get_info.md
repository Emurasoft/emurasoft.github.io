# EP\_GET\_INFO

プラグインに関するさまざまな情報を取得します。

```
EP_GET_INFO
hwnd = hwndParent;
wParam = flag;
lParam = 0;
```

## パラメーター

`hwndParent`

EmEditor のフレームまたは EmEditor ビューのウィンドウ ハンドルが格納されています。

`flag`

取得する情報の種類が指定されます。次の値のいずれかになります。

| 定数 | 説明 |
| --- | --- |
| EPGI\_ALLOW\_OPEN\_SAME\_GROUP | ファイルを同じグループ内で開くことを許す場合に TRUE を返します。 |
| EPGI\_ALLOW\_MULTIPLE\_INSTANCES | プラグインが複数インスタンスをサポートする場合に TRUE を返します。プラグインが 2 個以上のフレームで同時に動作することが許される場合には、このメッセージは TRUE を返す必要があります。複数インスタンスが実行している間、グローバル変数は共有されることに注意してください。 |
| EPGI\_MAX\_EE\_VERSION | 対応するもっとも新しい EmEditor のバージョン番号 \* 1000 を返します。EmEditor からは送信されません。 |
| EPGI\_MIN\_EE\_VERSION | 対応するもっとも古い EmEditor のバージョン番号 \* 1000 を返します。EmEditor からは送信されません。 |
| EPGI\_SUPPORT\_EE\_PRO | EmEditor Professional をサポートする場合に TRUE を返します。EmEditor からは送信されません。 |
| EPGI\_SUPPORT\_EE\_STD | EmEditor Standard をサポートする場合に TRUE を返します。EmEditor からは送信されません。 |
| EPGI\_USE\_CUSTOM\_BAR | プラグインがカスタム バーを表示する場合に TRUE を返します。この場合、プラグインは[\[カスタム バー オプション\]](../../cmd/window/pane_menu) メニューに他のバーと一緒に表示されます。(Version 25.1 以上で利用できます。) |

## 戻り値

flag によって返す値が異なります。

[フレームワーク](../framework/index)を使用する場合は、このメッセージを処理する必要はありません。代わりに、クラスで `_ALLOW_OPEN_SAME_GROUP`、`_ALLOW_MULTIPLE_INSTANCES`、`_USE_CUSTOM_BAR` を設定します。[CETLFrame 内部で必要なメンバー変数](../member_variables/index)を参照してください。

## 例

フレームワークを使用しない場合は、[フレームワークを使用せずにプラグインを作成する (チュートリアル)](../tutorial/no_framework)の `PlugInProc` の `switch` 文に次の行を追加します。

```cpp
case EP_GET_INFO:
	return wParam == EPGI_ALLOW_OPEN_SAME_GROUP || wParam == EPGI_ALLOW_MULTIPLE_INSTANCES;
```

## バージョン

Version 5.00 以上で利用できます。
