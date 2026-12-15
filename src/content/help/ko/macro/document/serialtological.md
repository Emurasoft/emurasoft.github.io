# SerialToLogical 메서드 (Document 개체)

일련 위치를 논리 좌표로 변환하고 그 위치를 [`Point` 개체](../point/index)로 검색합니다.

### \[JavaScript\]

```javascript
point = document.SerialToLogical( nSerialPos );
```

### \[VBScript\]

```vbscript
Set point = document.SerialToLogical( nSerialPos )
```

## 매개 변수

`nSerialPos`

일련 위치를 지정합니다. 일련 위치는 전체 텍스트의 처음부터 센 문자의 1부터 시작하는 인덱스입니다.

## 예시

### \[JavaScript\]

```javascript
point = document.SerialToLogical( 10 );
x = point.x;
y = point.y;
```

### \[VBScript\]

```vbscript
Set point = document.SerialToLogical( 10 )
x = point.x
y = point.y
```

## 버전

EmEditor Professional 버전 17.0 이상에서 지원됩니다.
