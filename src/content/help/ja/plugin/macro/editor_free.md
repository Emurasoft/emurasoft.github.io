# Editor\_Free

指定するプラグインを開放します。このインライン関数を使うか、または [EE\_FREE](../message/ee_free)
メッセージを直接送ることができます。通常、EmEditorのプラグイン設定ダイアログ ボックスで使用されます。

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`atom`

プラグインのファイル名 (たとえば `WordCount.dll`) のグローバル アトム (`GlobalAddAtom`) を指定します。プラグインが PlugIns フォルダーの直下にない場合は、このフォルダーからの相対パスを使用します。

## 戻り値

プラグインの開放に成功したら TRUE を返します。失敗すると FALSE を返します。
