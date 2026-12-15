# LogicalToSerial 메서드 (Document 개체)

지정한 위치의 논리 좌표를 1부터 시작하는 일련 위치로 변환합니다.

### \[JavaScript\]

```javascript
nSerialPos = document.LogicalToSerial( x, y );
```

### \[VBScript\]

```vbscript
nSerialPos = document.LogicalToSerial( x, y )
```

## 매개 변수

`x`

1부터 시작하는 가로(문자) 위치를 지정합니다.

`y`

1부터 시작하는 세로(줄) 위치를 지정합니다.

## 예시

### \[JavaScript\]

```javascript
n = document.LogicalToSerial( 5, 1 );
```

### \[VBScript\]

```vbscript
n = document.LogicalToSerial( 5, 1 )
```

## 버전

EmEditor Professional 버전 17.0 이상에서 지원됩니다.
