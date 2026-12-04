# Item プロパティ (Windows コレクション)

指定するインデックスのウィンドウの Window オブジェクトを取得します。

## 

### \[JavaScript\]

```javascript
wnd = shell.windows.Item( Index );
```

### \[VBScript\]

```vbscript
wnd = shell.windows.Item( Index )
```

## パラメーター

_Index_

ウィンドウのインデックスを 1 を基底とする整数で指定します。

## 例

### \[JavaScript\]

```javascript
alert( "最初のウィンドウの名前: " + shell.windows.Item(1).Caption );
```

### \[VBScript\]

```vbscript
alert "最初のウィンドウの名前: " & shell.windows.Item(1).Caption
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
