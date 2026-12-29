# EP\_GET\_BITMAP

ツールバーに表示される様々なサイズと色数のプラグイン ボタンのビットマップのリソースIDを取得します。

```
EP_GET_BITMAP
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## パラメーター

`hwndParent`

EmEditor のフレーム、またはプラグインの設定ダイアログ ボックスなどのダイアログ ボックスのウィンドウ ハンドルが格納されています。

`flags`

取得するツールバー ボタンのサイズと色数と状態を指定します。次の値の組み合わせになります。現在、EmEditor は BITMAP\_256\_COLOR を送信しません。

| 定数 | 説明 |
| --- | --- |
| BITMAP\_SMALL | 小さいサイズのビットマップ (16x16ピクセル) |
| BITMAP\_LARGE | 大きいサイズのビットマップ (24x24ピクセル) |
| BITMAP\_16\_COLOR | 16色のビットマップ |
| BITMAP\_24BIT\_COLOR | 24bit色(True Color)のビットマップ |
| BITMAP\_256\_COLOR | 256色のビットマップ |
| BITMAP\_DEFAULT | 通常状態のビットマップ |
| BITMAP\_DISABLED | 無効状態のビットマップ |
| BITMAP\_HOT | 強調状態のビットマップ |

## 戻り値

要求されたサイズと色数のビットマップリソースIDを返さなければなりません。0を返すと、EmEditor は、エクスポートする関数
GetBitmapID を使って、小さいサイズ、16色ビットマップのリソースIDを取得します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージを処理する必要はありません。代わりに、クラスで `_IDB_BITMAP`、`_IDB_16C_24`、`_IDB_TRUE_...` を設定します。[CETLFrame 内部で必要なメンバー変数](../member_variables/index)を参照してください。

## 例

フレームワークを使用しない場合は、[フレームワークを使用せずにプラグインを作成する (チュートリアル)](../tutorial/no_framework)の `PlugInProc` の `switch` 文に次の行を追加します。`IDB_ICON_16` と `IDB_ICON_24` は、リソース ファイルにある 16 x 16 ピクセルと 24 x 24 ピクセルのビットマップです。

```cpp
case EP_GET_BITMAP:
	return ( wParam & BITMAP_LARGE ) ? IDB_ICON_24 : IDB_ICON_16;
```
