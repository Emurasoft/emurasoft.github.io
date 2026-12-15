# 단계 반복 명령

## 요약

지정한 최근 단계를 지정한 횟수만큼 반복합니다.

## 설명

[**반복** 대화 상자](../../dlg/repeat_count/index)를 표시하여 지정한 마지막 단계를 지정한 횟수만큼 반복합니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **반복 단계**
- [모든 명령](../tools/all_commands): **편집** \> **다시 실행** \> **반복 단계**
- 도구 모음: ![단계 반복](../../images/repeat_steps.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_REPEAT_STEPS (4075)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4075);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4075
```
