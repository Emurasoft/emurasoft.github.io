# 사용자 정의 DSV 모드 명령
## 요약

사용자 정의 DSV (구분 기호로 구분) 모드를 선택합니다.

## 설명

사용자 정의 DSV (구분 기호로 구분) 모드를 선택합니다. 정확히 말하면, 이 명령은 **사용자 지정** 대화 상자의 [**CSV 형식** 페이지](../../dlg/customize/csv/index) 목록에서 세 번째 형식을 선택하며, 이 형식은 기본적으로 사용자 정의 DSV입니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): 없음
- 도구 모음: ![사용자 정의 DSV 모드](../../images/dsv.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MODE_DSV (4476)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4476);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4476
```
