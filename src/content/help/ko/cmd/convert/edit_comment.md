# 주석 명령

## 요약

선택 영역 또는 현재 줄을 주석으로 처리합니다.

## 설명

선택 영역의 시작과 끝에 주석 기호를 삽입하여 선택 영역을 주석 처리합니다. 선택 영역이 없으면 이 명령은 현재 줄을 주석 처리합니다. 이 명령은 텍스트 전용 구성에는 적용되지 않습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **주석**
- [모든 명령](../tools/all_commands): **변환** \> **주석**
- 도구 모음: ![주석 버튼](../../images/editcomment.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_EDIT_COMMENT (4371)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4371);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4371
```
