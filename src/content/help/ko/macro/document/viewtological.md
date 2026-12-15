# ViewToLogical 메서드 (Document 개체)

지정한 위치의 표시 좌표를 논리 좌표로 변환하고 그 위치를 [`Point` 개체](../point/index)로 검색합니다.

### \[JavaScript\]

```javascript
point = document.ViewToLogical( x, y );
```

### \[VBScript\]

```vbscript
Set point = document.ViewToLogical( x, y )
```

## 매개 변수

`x`

1부터 시작하는 가로(문자) 위치를 지정합니다.

`y`

1부터 시작하는 세로(줄) 위치를 지정합니다.

## 예시

### \[JavaScript\]

```javascript
point = document.ViewToLogical( 10, 1 );
x = point.x;
y = point.y;
```

### \[VBScript\]

```vbscript
Set point = document.ViewToLogical( 10, 1 )
x = point.x
y = point.y
```

## 버전

EmEditor Professional 버전 17.0 이상에서 지원됩니다.
