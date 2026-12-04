# 모두 저장 명령

## 요약

현재 열려있는 모든 파일을 저장합니다.

## 설명

이 명령은 엠에디터에 열려있는 모든 창에 [**저장** 명령](file_save) 을 적용시킵니다.
제목이 정해지지 않은 파일이 존재한다면, 파일의 이름을 입력하여 저장 할수 있는 **다른 이름으로 저장** 대화 상자가 나타납니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **모두 저장**
- [모든 명령](../tools/all_commands): **파일** \> **저장**
\> **모두 저장**
- 도구 모음:
![모두 저장](../../images/filesaveall.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_SAVE_ALL (4101)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4101);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4101
```
