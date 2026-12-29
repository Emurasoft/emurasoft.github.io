# EP\_SYNC\_NOW

同期機能がサポートされていれば、プラグインへ今すぐ同期するように指示します。

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## パラメーター

`hwndView`

アクティブな EmEditor ビューのウィンドウ ハンドルが格納されています。

`nFlags`

このフラグには、次の値の組み合わせが含まれます。SYNC\_FLAG\_SEND と SYNC\_FLAG\_RECEIVE の両方が含まれることはありません。

| 値 | 意味 |
| --- | --- |
| SYNC\_FLAG\_SEND | プラグインは設定を送信します。 |
| SYNC\_FLAG\_RECEIVE | プラグインは設定を受信します。 |
| SYNC\_FLAG\_FORCE | SYNC\_FLAG\_RECEIVE と一緒に指定された場合、プラグインは設定ファイルのタイム スタンプが古くても設定を受信します。SYNC\_FLAG\_SEND と一緒に指定された場合、プラグインは同期フォルダーの設定の方が新しくても設定を送信します。 |
| SYNC\_FLAG\_REFRESH\_UI | プラグインは設定を受信した後、UI を更新します。 |

## 戻り値

戻り値は無視されます。

[フレームワーク](../framework/index)を使用する場合は、このメッセージが届くと、クラスの関数 `SyncNow` が呼び出されます。

## バージョン

Version 20.9 以上で利用できます。
