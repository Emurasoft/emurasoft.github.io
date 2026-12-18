# 비어 있지 않은 가장 짧은 줄/셀 찾기 명령

## 요약

CSV가 아닌 문서에서 비어 있지 않은 가장 짧은 줄을 찾거나 CSV 문서의 현재 열에서 비어 있지 않은 가장 짧은 셀을 찾습니다.

## 설명

CSV가 아닌 문서에서는 비어 있지 않은 가장 짧은 줄을, CSV 문서에서는 현재 열에서 비어 있지 않은 가장 짧은 셀을 찾습니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **비어 있지 않은 가장 짧은 줄/셀 찾기**
- [모든 명령](../tools/all_commands): **검색** \> **비어 있지 않은 가장 짧은 줄/셀 찾기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FIND_SHORTEST (4050)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4050);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4050
```
