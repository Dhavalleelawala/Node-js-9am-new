Employee Management System
  User's (user model)
    -> Employee
    -> Manager
    -> Admin
     
   : register(only for Employee)
        -> profile only active by admin or manager

   : employee can login
        -> view own task 
        -> complete task (request)
        -> remove task

  admin(access)
    -> Add manager
    -> view manager and employee task
    -> active and deactive employee and manager

   manager(access)
       -> manager assign task to employee
       -> manager can complete task request