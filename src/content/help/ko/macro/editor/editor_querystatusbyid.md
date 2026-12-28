# QueryStatusByID 메서드 (Editor 개체)

지정한 명령의 현재 상태, 즉 명령이 사용 가능한지와 선택되어 있는지를 검색합니다.

### \[JavaScript\]

```javascript
nStatus = editor.QueryStatusByID( nID );
```

### \[VBScript\]

```vbscript
nStatus = editor.QueryStatusByID( nID )
```

## 매개 변수

`nID`

조회할 명령 ID를 나타내는 정수를 지정합니다. 사용할 수 있는 명령 목록은 [**명령 참조**](../../cmd/index)를 참조하십시오. 모든 명령을 사용할 수 있거나 지원되는 것은 아닙니다.

## 반환 값

다음 값의 조합을 반환합니다.

|     |     |
| --- | --- |
| eeStatusEnabled | 명령이 사용 가능합니다. |
| eeStatusLatched | 명령이 선택되어 있습니다. |

## 예시

### \[JavaScript\]

다음 예시는 줄 바꿈이 켜져 있으면 끕니다. **줄 바꿈 없음** 명령의 ID는 4208입니다.

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
