# Point 개체

이 개체는 문서 안의 위치입니다. [`LogicalToView`](../document/logicaltoview), [`SerialToLogical`](../document/serialtological) 및 [`ViewToLogical`](../document/viewtological) 메서드가 이 개체를 반환합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`x`](x) | Point 개체의 1부터 시작하는 가로(또는 문자) 위치를 나타냅니다. |
| [`y`](y) | Point 개체의 1부터 시작하는 세로(또는 줄) 위치를 나타냅니다. |

## 예시

### \[JavaScript\]

다음 예시는 문서의 10번째 문자의 위치를 표시합니다.

```javascript
pt = document.SerialToLogical( 10 );
alert( "Line " + pt.y + ", character " + pt.x );
```

## 버전

EmEditor Professional 버전 17.0 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
x
y
```
