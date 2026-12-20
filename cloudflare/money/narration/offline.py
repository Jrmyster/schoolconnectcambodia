# Prevent this local audio process and its children from opening network sockets.
from ctypes import CDLL, c_void_p,c_uint,c_char_p,c_int
sc=CDLL("libseccomp.so.2")
sc.seccomp_init.restype=c_void_p
sc.seccomp_syscall_resolve_name.argtypes=[c_char_p]
f=c_void_p(sc.seccomp_init(0x7fff0000))
for name in [b'socket',b'connect',b'sendto',b'sendmsg']:
 if sc.seccomp_rule_add(f,c_uint(0x00050001),sc.seccomp_syscall_resolve_name(name),0):raise RuntimeError()
if sc.seccomp_load(f):raise RuntimeError()
import onnxruntime as rt
rt.disable_telemetry_events()
import numpy as np,wave
from kokoro_onnx import Kokoro
opts=rt.SessionOptions()
opts.intra_op_num_threads=4
opts.inter_op_num_threads=1
k=Kokoro.from_session(rt.InferenceSession('full.onnx',sess_options=opts,providers=['CPUExecutionProvider']),'voices.bin')
def save(name,a):
 with wave.open(name+'.wav','wb') as w:
  w.setparams((1,2,24000,0,'NONE','NONE'))
  w.writeframes((np.clip(a,-.998,.998)*32767).astype('<i2').tobytes())
