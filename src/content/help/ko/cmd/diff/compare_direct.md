# 직접 비교 명령

## 요약

옵션을 지정하지 않고 최근에 본 두 문서를 직접 비교합니다.

## 설명

옵션을 지정하지 않고 최근에 본 두 문서를 직접 비교합니다.
엠에디터는 두 파일의 인코딩이 동일하지 않은 경우 알림창을 나타내지만, 비교를 계속 진행합니다.

## 실행하는 방법

- 기본 메뉴: **비교** \> **직접 비교**
- [모든 명령](../tools/all_commands): **비교** \> **직접 비교**
- 도구 모음: ![비교 버튼](../../images/compare24x16.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_COMPARE_DIRECT (4492)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4492);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4492
```
