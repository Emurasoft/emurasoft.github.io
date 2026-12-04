# SerialToLogical メソッド (Document オブジェクト)

シリアル位置を論理座標に変換します。

## 

### \[JavaScript\]

```javascript
point = document.SerialToLogical( nSerialPos );
```

### \[VBScript\]

```vbscript
point = document.SerialToLogical( nSerialPos )
```

## パラメーター

_nSerialPos_

シリアル位置を指定します。シリアル位置は、1を基底とするテキスト全体の最初からの文字位置です。

## 例

### \[JavaScript\]

```javascript
point = document.SerialToLogical( 10 );
x = point.x;
y = point.y;
```

### \[VBScript\]

```vbscript
point = document.SerialToLogical( 10 )
x = point.x
y = point.y
```

## バージョン

EmEditor Professional Version 17.0 以上で利用できます。
