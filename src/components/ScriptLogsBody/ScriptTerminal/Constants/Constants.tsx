export const logs = `Traceback (most recent call last): 
File “main”, line 31, in process
NameError% global name ‘custome_table1’ is not defined 

  at org.python.core.Py.NameError(Pyjava:261) 
  at org.python.core.PyFrame.getglobal(PyFrame.java:313) 
  at org.python.pycode._pyx11.process$1(main:36) 
  at org.python.pycode._pyx11.call _function (main) 
  at org.python.core.Py TableCode.call(Py TableCode.java:173) 
  at org.python.core.PyBaseCode.call (PyBaseCode.java:119) 
  at org.python.core.PyFunction._call_(PyFunction.java:406) 
  at org.python.core.PyFunction._call_(PyFunction.java:401) 
  at com.x0x08.wizquant.processing.service.scripts.Script TaskServiceSPythonScriptTaskRuntime.processStep(ScriptTaskService.java:278)
  at com.x0x08.wizquant.processing.service.scripts.Script TaskService$PythonScript TaskRuntime.processStep(Script TaskService java:188) 
  at com.x0x08.wizquant.processing.service.scripts.Abstract TaskService.caliProcessFunc(AbstractTaskService.java:109) 
  at com.x0x08.wizquant.processing.service.TaskService.processInput(TaskService.java:72)
  at com.x0x08.wizquant.processing.service.scripts.SimulationService$ScheduledTaskRunnable.processStep(SimulationService.java:327)
  at com.x0x08.wizquant.processing.service.scripts.SimulationService$ScheduledTaskRunnable.runimpl(SimulationService.java:280)
  t com.x0x08.wizquant.processing.service.dataflow.FlowService$Abstract	TaskRunnable.run(FlowService.java:338) 
  at java.base/java.util.concurrent.Executors$RunnableAdapter.call(Executors.java:515)
  at java.base/java.util.concurrent.FutureTask.run(Future Task java:264)
  at java.base/java.util.concurrent.ThreadPoolExecutor.runWorker(ThreadPoolExecutor.java:1130)
  at java.base/java.util.concurrent.ThreadPoolExecutor$Worker.run(ThreadPoo|Executor.java:630)
  t java.base/java.lang.Thread.run(Thread.java:831)
`;
