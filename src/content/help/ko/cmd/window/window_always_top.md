# 항상 상위 명령

## 요약

이 창을 항상 위에 표시할지를 전환합니다.

## 설명

항상 위 상태를 전환합니다. 항상 위가 사용되면 EmEditor 창은 포커스를 잃어도 계속 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **창** \> **항상 상위**
- [모든 명령](../tools/all_commands): **창** \> **항상 위** \> **항상 위**
- 도구 모음: ![항상 상위](../../images/windowalwaystop.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_WINDOW_ALWAYS_TOP (4239)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4239);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4239
```
