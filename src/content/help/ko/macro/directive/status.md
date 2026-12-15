# \#status 지시문 (스크립트 지시문)

ID로 지정한 명령을 흉내 내도록 현재 매크로의 상태(매크로를 사용할 수 있는지 여부와 선택 표시가 되어 있는지 여부)를 지정합니다. 매크로 메뉴와 매크로 도구 모음은 이렇게 지정된 명령의 상태에 따라 매크로 상태를 업데이트합니다. 이 지시문은 스크립트의 첫 부분, 주 코드보다 위에 지정해야 합니다.

```
#status = _id_
```

## 매개 변수

`id`

상태를 조회하는 데 사용할 명령 ID의 정수 값을 지정합니다. 이 값은 [`QueryStatusByID` 메서드](../editor/editor_querystatusbyid)의 `nID` 매개 변수와 같습니다.

## 예시

이 매크로는 자동 복사 명령(ID = 3979)을 흉내 냅니다. 자동 복사 기능이 켜져 있으면 매크로 메뉴와 도구 모음 버튼에 선택 표시가 되고, 자동 복사 기능이 꺼져 있으면 선택 표시가 되지 않습니다.

### \[JavaScript\]
```javascript
#status = 3979
editor.ExecuteCommandByID(3979);   // 3979 = EEID_AUTO_COPY
```

### \[VBScript\]
```vbscript
#status = 3979
editor.ExecuteCommandByID 3979   ' 3979 = EEID_AUTO_COPY
```

## 버전

EmEditor Professional 버전 16.4 이상에서 지원됩니다.
